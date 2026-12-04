<?php
use Ozz\Core\Router;
use Ozz\Core\Request;
use Ozz\Core\Response;
use Ozz\Core\Auth;

/**
 * Uncomment below route if you using Ozz CMS
 */
// Router::get('/{slug}', function(Request $request) {
//   if (get_post($request->urlParam('slug'))) {
//     get_cms_page($request->urlParam('slug'));
//   } else {
//     return render_error_page();
//   }
// });

Router::get('/', function(){
  $data = [
    'greeting' => 'Welcome to <span>ozz</span>',
    'caption' => 'A simplest and light-weight PHP micro framework with built-in CMS',
    'button' => [
      'text' => 'Documentation',
      'link' => '/docs/'
    ]
  ];

  return view('welcome', $data);
});

Router::get('/api', function(){
  return json( [ 'name' => 'John Doe', 'age' => 26 ] );
});

// Default auth routes
use App\controller\AuthController;

Router::get(AUTH_PATHS['verify_account'].'/{token}', [AuthController::class, 'verifyUserAccount']);

Router::get(AUTH_PATHS['reset_password'].'/{token}', [AuthController::class, 'resetPassword']);

Router::get(AUTH_PATHS['logout'], fn() => Auth::logout());

Router::getGroup(['auth'], null, [
  AUTH_PATHS['login']    => fn() => view('auth/login'),
  AUTH_PATHS['signup']   => fn() => view('auth/sign-up'),
  AUTH_PATHS['forgot_password'] => fn() => view('auth/forgot-password'),
  '/admin' => fn() => view('auth/admin', Auth::info())
]);

Router::postGroup(['auth'], [
  AUTH_PATHS['login']           => [AuthController::class, 'loginUser'],
  AUTH_PATHS['signup']          => [AuthController::class, 'registerUser'],
  AUTH_PATHS['forgot_password'] => [AuthController::class, 'passwordResetRequest'],
  AUTH_PATHS['reset_password']  => [AuthController::class, 'updateNewPassword'],
]);

