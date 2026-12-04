<?php
namespace App\middleware;

use Ozz\Core\Request;
use Ozz\Core\Response;
use Ozz\Core\Auth;

class AuthMiddleware {

  public function handle(Request $request, Response $response){
    // Pages to be denied to logged in users
    $deniedPages = [
      AUTH_PATHS['login'],
      AUTH_PATHS['signup'],
      AUTH_PATHS['forgot_password'],
      AUTH_PATHS['reset_password'],
    ];

    $loggedIn = Auth::isLoggedIn();
    $isDeniedPage = in_array($request->path(), $deniedPages);

    if($loggedIn && $isDeniedPage){
      return $response->redirect(Auth::getLandingPage());
    } elseif(!$loggedIn && !$isDeniedPage){
      return $response->redirect('/login?redirect='.$request->path());
    }
  }

}
