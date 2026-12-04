<?php
/**
 * User_log migration
 */
use Ozz\Core\system\migration\Schema;

class User_log {
  
  public function up(){
    Schema::createTable('user_log', [
      'id'             => ['bigint', 'ai', 'primary', 'nn'],
      'user_id'        => ['bigint', 'nn'],
      'user_ip'        => ['str:255', 'nn'],
      'type'           => ['str:50', 'nn'],
      'status'         => ['str:50', 'nn'],
      'is_active'      => ['bool', 'default:0', 'nn'],
      'user_agent'     => ['txt', 'nn'],
      'timestamp'      => ['int', 'nn'],
    ]);
  }
  
  public function down(){
    Schema::dropTable('user_log');
  }
}
