// All database queries for expenses live here.
const supabase = require('../config/supabase');

const table = () => supabase.from('expenses');

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

const findAll = async () =>
  unwrap(
    await table()
      .select('*')
      .order('date', { ascending: false })
      .order('created_at', { ascending: false })
  );

const findById = async (id) => unwrap(await table().select('*').eq('id', id).maybeSingle());

const create = async (record) => unwrap(await table().insert(record).select().single());

const update = async (id, changes) =>
  unwrap(await table().update(changes).eq('id', id).select().maybeSingle());

const remove = async (id) => unwrap(await table().delete().eq('id', id).select().maybeSingle());

module.exports = { findAll, findById, create, update, remove };
