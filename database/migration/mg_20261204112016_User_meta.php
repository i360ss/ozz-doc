<?php
/**
 * User_meta migration
 */
use Ozz\Core\system\migration\Schema;

class User_meta {
  
  public function up(){
    Schema::createTable('user_meta', [
      'id'             => ['bigint', 'ai', 'primary', 'nn'],
      'user_id'        => ['bigint', 'nn'],
      'meta_key'       => ['str:255', 'nn'],
      'meta_value'     => ['txt', 'nn'],
      'timestamp'      => ['int', 'nn'],
    ]);
  }
  
  public function down(){
    Schema::dropTable('user_meta');
  }
}
