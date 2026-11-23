const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '../tcb-functions/wordLabApi/index.js'), 'utf8');
function setup(status = 'published') {
  const unit = { _id: 'unit-1', id: 'unit-1', teacher_id: 'owner', teacher_name: '教师', project_id: 'lzrtc-public-english-2026', title: '测试词单', status, share_code: 'ABC123', words_json: JSON.stringify([{ id: 'word-1', word: 'train', audio_file_id: 'cloud://audio' }]) };
  const collections = { word_units: [unit], word_attempts: [{ id: 'attempt-1', unit_id: unit.id, score: 90 }] };
  let session = { role: 'teacher', teacher_id: 'owner', teacher_name: '教师' };
  let deletedFiles = 0;
  const matches = (row, where) => Object.entries(where).every(([key, value]) => value && value.neq !== undefined ? row[key] !== value.neq : row[key] === value);
  const db = {
    command: { neq: (value) => ({ neq: value }) },
    collection(name) {
      let filter = {};
      return {
        where(value) { filter = value; return this; },
        doc(id) { filter = { _id: id }; return this; },
        limit() { return this; }, skip() { return this; },
        async get() { return { data: structuredClone((collections[name] || []).filter((row) => matches(row, filter))) }; },
        async update(changes) {
          const rows = (collections[name] || []).filter((row) => matches(row, filter));
          rows.forEach((row) => Object.assign(row, changes));
          return { updated: rows.length };
        },
        async set() { throw new Error('Unexpected record replacement'); },
        async remove() { throw new Error('Deletion must preserve records'); },
      };
    },
  };
  const app = { database: () => db, deleteFile: async () => { deletedFiles++; }, getTempFileURL: async () => ({ fileList: [] }) };
  const context = vm.createContext({
    exports: {}, console, Buffer, URL, setTimeout, clearTimeout,
    require(name) {
      if (name === '@cloudbase/node-sdk') return { init: () => app };
      if (name === 'tencentcloud-sdk-nodejs-asr') return { asr: {} };
      if (name === './archive-class-access') return { archiveClassAccess: () => ({}) };
      return require(name);
    },
    testSession: () => session,
  });
  vm.runInContext(source, context);
  vm.runInContext('ensureCollections = async () => {}; validSession = async () => testSession(); temporaryUrlMap = async () => new Map();', context);
  const request = async (action, data = {}) => {
    const result = await context.exports.main({ body: { action, token: 'test', unitId: unit.id, ...data } });
    return { status: result.statusCode, ...JSON.parse(result.body) };
  };
  return { unit, collections, request, context, setSession: (value) => { session = value; }, fileDeletes: () => deletedFiles };
}

test('本人删除已发布词单，保留词语、音频和学生成绩', async () => {
  const env = setup();
  assert.equal((await env.request('teacherDeleteUnit')).status, 200);
  assert.equal(env.unit.status, 'deleted');
  assert.equal(JSON.parse(env.unit.words_json)[0].audio_file_id, 'cloud://audio');
  assert.equal(env.collections.word_attempts[0].score, 90);
  assert.equal(env.fileDeletes(), 0);
});
test('草稿支持删除及重复请求', async () => {
  const env = setup('draft');
  assert.equal((await env.request('teacherDeleteUnit')).status, 200);
  const deletedAt = env.unit.deleted_at;
  assert.equal((await env.request('teacherDeleteUnit')).status, 200);
  assert.equal(env.unit.deleted_at, deletedAt);
});
test('登录失效时不能删除或恢复', async () => {
  const env = setup(); env.setSession(null);
  assert.equal((await env.request('teacherDeleteUnit')).status, 401);
  assert.equal((await env.request('teacherRestoreUnit')).status, 401);
  assert.equal(env.unit.status, 'published');
});
test('其他教师不能删除或恢复此词单', async () => {
  const env = setup(); env.setSession({ role: 'teacher', teacher_id: 'other' });
  assert.equal((await env.request('teacherDeleteUnit')).status, 404);
  assert.equal((await env.request('teacherRestoreUnit')).status, 404);
  assert.equal(env.unit.status, 'published');
});
test('其他项目词单不能删除', async () => {
  const env = setup(); env.unit.project_id = 'another-project';
  assert.equal((await env.request('teacherDeleteUnit')).status, 404);
});
test('删除后从个人列表和共享列表移除，学生链接停用', async () => {
  const env = setup(); await env.request('teacherDeleteUnit');
  assert.equal((await env.request('teacherListUnits')).rows.length, 0);
  assert.equal((await env.request('teacherListSharedUnits')).rows.length, 0);
  assert.equal((await env.request('studentGetUnit', { shareCode: 'ABC123' })).status, 404);
});
test('撤销删除恢复为草稿，重复恢复不改变状态', async () => {
  const env = setup(); await env.request('teacherDeleteUnit');
  assert.equal((await env.request('teacherRestoreUnit')).status, 200);
  assert.equal(env.unit.status, 'draft');
  assert.equal(env.unit.deleted_at, null);
  assert.equal((await env.request('teacherListUnits')).rows.length, 1);
  assert.equal((await env.request('teacherListSharedUnits')).rows.length, 0);
  assert.equal((await env.request('teacherRestoreUnit')).status, 200);
});
test('过期页面不能编辑或重新发布已删除词单', async () => {
  const env = setup(); await env.request('teacherDeleteUnit');
  const edit = await env.request('teacherSaveUnit', { id: env.unit.id, title: '新标题', words: [{ id: 'word-1', word: 'train' }] });
  assert.equal(edit.status, 409);
  assert.equal((await env.request('teacherPublishUnit')).status, 404);
  assert.equal(env.unit.status, 'deleted');
});
test('在删除前开始的更新也不能重新激活已删除词单', async () => {
  const env = setup(); await env.request('teacherDeleteUnit');
  await assert.rejects(vm.runInContext("updateActiveTeacherUnit('unit-1', 'owner', { status: 'draft' })", env.context), { status: 409 });
  assert.equal(env.unit.status, 'deleted');
});
