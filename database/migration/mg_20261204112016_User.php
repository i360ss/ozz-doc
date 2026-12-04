<?php
/**
 * User Migration
 */
use Ozz\Core\system\migration\Schema;

class User {

  public function up(){
    Schema::createTable('user', [
      'user_id'           => ['bigint', 'ai', 'primary', 'nn'],
      'username'          => ['str:150', 'unique', 'nn'],
      'first_name'        => ['str:150', 'nn'],
      'last_name'         => ['str:150', 'nn'],
      'email'             => ['str:150', 'unique', 'nn'],
      'password'          => ['str:255', 'nn'],
      'role'              => ['str:20', 'nn'],
      'status'            => ['str:20', 'nn'],
      'activation_key'    => ['str:255', 'nn'],
      'avatar'            => ['txt', 'nn'],
      'registered_at'     => ['int', 'nn'],
      'email_verified_at' => ['int', 'nn'],
      'last_change_at'    => ['int', 'default:CURRENT_TIMESTAMP', 'nn'],
    ]);
  }

  public function down(){
    Schema::dropTable('user');
  }
}