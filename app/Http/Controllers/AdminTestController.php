<?php

namespace App\Http\Controllers;

use App\Models\Test;
use Illuminate\Http\Request;

class AdminTestController extends Controller
{

// Get all tests
public function index()
{
$tests = Test::with('user')->latest()->get();

return response()->json($tests);
}

// Update status
public function updateStatus(Request $request, $id)
{

$test = Test::findOrFail($id);

$test->update([
'status'=>$request->status
]);

return response()->json([
'message'=>"Status updated"
]);

}

// Delete test
public function destroy($id)
{

$test = Test::findOrFail($id);

$test->delete();

return response()->json([
'message'=>"Test deleted"
]);

}

}