import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from '../projects/calculator/logic.mjs';
test('precedence and parentheses',()=>{assert.equal(calculate('2+3×4'),14);assert.equal(calculate('(2+3)*4'),20)});
test('decimal and unary signs',()=>{assert.equal(calculate('0.1+0.2'),0.3);assert.equal(calculate('-3*-2'),6);assert.equal(calculate('1e-8*2'),2e-8)});
test('reject invalid input',()=>{for(const q of ['1/0','2+','1..2','2(3)','alert(1)','(3+2']) assert.throws(()=>calculate(q))});
