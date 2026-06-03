<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AuthController extends Controller
{
  public function register(Request $request)
  {
    $data = $request->validate([
      'name' => 'required|string|max:255',
      'email' => 'required|email|max:255|unique:users,email',
      'password' => 'required|string|min:8|confirmed|regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/',
    ], [
      'password.regex' => 'Password must contain at least one lowercase letter, one uppercase letter, and one digit.',
      'password.confirmed' => 'Password confirmation does not match.',
    ]);

    $plainToken = Str::random(60);

    $user = User::create([
      'name' => $data['name'],
      'email' => $data['email'],
      'password' => $data['password'],
      'is_admin' => false,
      'api_token' => hash('sha256', $plainToken),
    ]);

    return response()->json([
      'token' => $plainToken,
      'user' => $user,
    ], 201);
  }

  public function login(Request $request)
  {
    $credentials = $request->validate([
      'email' => 'required|email',
      'password' => 'required|string',
    ]);

    $user = User::where('email', $credentials['email'])->first();

    if (! $user || ! password_verify($credentials['password'], $user->password)) {
      return response()->json(['message' => 'Invalid email or password.'], 422);
    }

    $plainToken = Str::random(60);
    $user->update(['api_token' => hash('sha256', $plainToken)]);

    return response()->json([
      'token' => $plainToken,
      'user' => $user,
    ]);
  }

  public function me(Request $request)
  {
    return response()->json($request->user());
  }

  public function logout(Request $request)
  {
    $request->user()->update(['api_token' => null]);

    return response()->json(['message' => 'Logged out successfully.']);
  }
}
