import React, { useState, useEffect } from 'react';
import './index.css';

const AddTaskModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [form,setForm] = useState({ title:'', description:'', status:'todo', category:'UI', priority:'Low', comments:0, files:0 });

  useEffect(()=>{ if(initialData) setForm(initialData); },[initialData]);

  if(!isOpen) return null;

  const handleChange = e => { const {name,value}=e.target; setForm({...form,[name]:name==='comments'||name==='files'?Number(value):value}); };
  const handleSubmit = e => { e.preventDefault(); onSubmit(form); setForm({ title:'', description:'', status:'todo', category:'UI', priority:'Low', comments:0, files:0 }); };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{initialData?'Edit':'Add'} Task</h3>
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required/>
          <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required/>
          <select name="status" value={form.status} onChange={handleChange}><option value="todo">To Do</option><option value="inprogress">In Progress</option><option value="done">Done</option></select>
          <select name="category" value={form.category} onChange={handleChange}><option value="UI">UI</option><option value="Dev">Dev</option></select>
          <select name="priority" value={form.priority} onChange={handleChange}><option value="Low">Low</option><option value="High">High</option><option value="Completed">Completed</option></select>
          <input type="number" name="comments" placeholder="Comments" value={form.comments} onChange={handleChange} min="0"/>
          <input type="number" name="files" placeholder="Files" value={form.files} onChange={handleChange} min="0"/>
          <div className="modal-buttons">
            <button type="submit">{initialData?'Update':'Add'}</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
