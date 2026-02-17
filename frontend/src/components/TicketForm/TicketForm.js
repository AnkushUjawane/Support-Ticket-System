import React, { useState } from 'react';
import { createTicket, classifyTicket } from '../../api';
import './TicketForm.css';

function TicketForm({ onTicketCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDescriptionBlur = async () => {
    if (description.trim().length > 10) {
      setLoading(true);
      try {
        const response = await classifyTicket(description);
        setCategory(response.data.suggested_category);
        setPriority(response.data.suggested_priority);
      } catch (error) {
        console.error('Classification failed:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createTicket({ title, description, category, priority });
      setTitle('');
      setDescription('');
      setCategory('');
      setPriority('');
      onTicketCreated();
    } catch (error) {
      alert('Failed to create ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ticket-form-container">
      <h2>Submit a Ticket</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
            required
          />
        </div>
        <div className="form-group">
          <label>Description *</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={handleDescriptionBlur}
            rows={5}
            required
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Category *</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} required>
              <option value="">Select...</option>
              <option value="billing">Billing</option>
              <option value="technical">Technical</option>
              <option value="account">Account</option>
              <option value="general">General</option>
            </select>
          </div>
          <div className="form-group">
            <label>Priority *</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} required>
              <option value="">Select...</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Submit Ticket'}
        </button>
      </form>
    </div>
  );
}

export default TicketForm;
