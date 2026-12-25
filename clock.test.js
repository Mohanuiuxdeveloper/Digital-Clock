const test=require('node:test');const assert=require('node:assert/strict');const {formatDuration,remainingSeconds,completion}=require('./indecclock.js');
test('format duration',()=>{assert.equal(formatDuration(1500),'25:00');assert.equal(formatDuration(3),'00:03');assert.equal(formatDuration(-1),'00:00')});
test('deadline handles delays',()=>{assert.equal(remainingSeconds(5000,1500),4);assert.equal(remainingSeconds(5000,6000),0)});
test('counts completed tasks',()=>assert.equal(completion([{done:true},{done:false},{done:true}]),2));