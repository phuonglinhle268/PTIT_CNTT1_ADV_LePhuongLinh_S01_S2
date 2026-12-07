const test = require('node:test');
const assert = require('node:assert');
const { tasks } = require('../src/tasks');
const { searchByTitle } = require('../src/filters');

const ids = r => r.map(t => t.id).join(',');

test('tìm theo chữ không phân biệt hoa thường', () => {
  assert.strictEqual(ids(searchByTitle(tasks, 'họp')), 'T2');
});

test('tìm có khoảng trắng thừa hai đầu', () => {
  assert.strictEqual(ids(searchByTitle(tasks, '  báo cáo  ')), 'T1');
});

test('không khớp từ khóa nào thì trả mảng rỗng', () => {
  assert.strictEqual(ids(searchByTitle(tasks, 'khách mời')), '');
});

test('từ khóa rỗng trả bản sao đủ việc, không đổi danh sách gốc', () => {
  const res = searchByTitle(tasks, '   ');
  assert.strictEqual(ids(res), 'T1,T2,T3');
  assert.notStrictEqual(res, tasks);
});
