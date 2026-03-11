<?php

namespace App\Http\Controllers;

use App\Models\Offer;
use App\Models\User;
use App\Notifications\OfferNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class OfferController extends Controller
{
    /**
     * GET /api/offers
     * Public – list all currently active offers with their product.
     */
    public function index()
    {
        $offers = Offer::with(['product' => function ($q) {
                        $q->select('id', 'name', 'price', 'image', 'category_id');
                    }])
                    ->currentlyActive()
                    ->latest()
                    ->get();

        return response()->json($offers);
    }

    /**
     * POST /api/offers  (admin only)
     * Create an offer and notify all users.
     */
    public function store(Request $request)
    {
        // ── Auth check ───────────────────────────────────────
        $user = $request->user();
        if (!$user || $user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // ── Validation ────────────────────────────────────────
        $validated = $request->validate([
            'product_id'       => 'required|exists:products,id',
            'title'            => 'required|string|max:255',
            'description'      => 'nullable|string',
            'discount_amount'  => 'nullable|numeric|min:0',
            'discount_percent' => 'nullable|numeric|min:0|max:100',
            'start_at'         => 'required|date',
            'end_at'           => 'required|date|after:start_at',
            'active'           => 'sometimes|boolean',
        ]);

        // ── Create ────────────────────────────────────────────
        $offer = Offer::create($validated);
        $offer->load('product');

        // ── Notify all users ──────────────────────────────────
        // Load each user with their notificationSettings so the
        // OfferNotification::via() can decide about the mail channel.
        $users = User::with('notificationSettings')
                     ->where('role', '!=', 'admin')
                     ->where('status', '!=', 'banned')
                     ->get();

        Notification::send($users, new OfferNotification($offer));

        return response()->json([
            'message' => 'Offer created and notifications sent.',
            'offer'   => $offer,
        ], 201);
    }

    /**
     * GET /api/admin/offers  (admin only)
     * Return ALL offers (including expired) for the admin panel.
     */
    public function adminIndex(Request $request)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $offers = Offer::with('product:id,name,price,image')
                       ->latest()
                       ->get();

        return response()->json($offers);
    }

    /**
     * PUT /api/admin/offers/{offer}  (admin only)
     * Update an existing offer.
     */
    public function update(Request $request, Offer $offer)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'product_id'       => 'sometimes|exists:products,id',
            'title'            => 'sometimes|string|max:255',
            'description'      => 'nullable|string',
            'discount_amount'  => 'nullable|numeric|min:0',
            'discount_percent' => 'nullable|numeric|min:0|max:100',
            'start_at'         => 'sometimes|date',
            'end_at'           => 'sometimes|date|after:start_at',
            'active'           => 'sometimes|boolean',
        ]);

        $offer->update($validated);

        return response()->json([
            'message' => 'Offer updated.',
            'offer'   => $offer->load('product'),
        ]);
    }

    /**
     * DELETE /api/admin/offers/{offer}  (admin only)
     */
    public function destroy(Request $request, Offer $offer)
    {
        $user = $request->user();
        if (!$user || $user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $offer->delete();

        return response()->json(['message' => 'Offer deleted.']);
    }
}
