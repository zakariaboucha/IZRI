<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\FrameColor;
use App\Models\FrameSize;
use App\Models\FrameMaterial;
use App\Models\LensMaterial;
use App\Models\LensType;

class ProductAttributeController extends Controller
{
    private function getModel($type)
    {
        switch ($type) {
            case 'frame-colors':
                return new FrameColor();
            case 'frame-sizes':
                return new FrameSize();
            case 'frame-materials':
                return new FrameMaterial();
            case 'lens-materials':
                return new LensMaterial();
            case 'lens-types':
                return new LensType();
            case 'frame-types':
                return new \App\Models\FrameType();
            default:
                return null;
        }
    }

    public function index($type)
    {
        $model = $this->getModel($type);
        if (!$model) {
            return response()->json(['message' => 'Invalid attribute type'], 400);
        }

        return response()->json($model->all());
    }

    public function store(Request $request, $type)
    {
        $model = $this->getModel($type);
        if (!$model) {
            return response()->json(['message' => 'Invalid attribute type'], 400);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $item = $model->create($validated);
        return response()->json($item, 201);
    }

    public function update(Request $request, $type, $id)
    {
        $model = $this->getModel($type);
        if (!$model) {
            return response()->json(['message' => 'Invalid attribute type'], 400);
        }

        $item = $model->find($id);
        if (!$item) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $item->update($validated);
        return response()->json($item);
    }

    public function destroy($type, $id)
    {
        $model = $this->getModel($type);
        if (!$model) {
            return response()->json(['message' => 'Invalid attribute type'], 400);
        }

        $item = $model->find($id);
        if (!$item) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        $item->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}
