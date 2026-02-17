import React, { useState, useEffect, useCallback } from 'react';
import { getTickets, updateTicket } from '../../api';
import './TicketList.css';

function TicketList({ refreshTrigger }) {
  const [tickets, setTickets] = useState([]);
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');

  const fetchTickets = useCallback(async () => {
    try {
      const params = {};
      if (category) params.category = category;
      if (priority) params.priority = priority;
      if (status) params.status = status;
      if (search) params.search = search;
      const response = await getTickets(params);
      setTickets(response.data);
    } catch (error) {
      console.error('Failed to fetch tickets:', error);
    }
  }, [category, priority, status, search]);

  useEffect(() => {
    fetchTickets();
  }, [refreshTrigger, fetchTickets]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateTicket(id, { status: newStatus });
      fetchTickets();
    } catch (error) {
      alert('Failed to update ticket');
    }
  };

  return (
    <div className="ticket-list-container">
      <h2>Tickets</h2>
      <div className="filters">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="billing">Billing</option>
          <option value="technical">Technical</option>
          <option value="account">Account</option>
          <option value="general">General</option>
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
      </div>
      <div className="tickets">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="ticket-card">
            <div className="ticket-header">
              <h3>{ticket.title}</h3>
              <span className={`badge ${ticket.priority}`}>{ticket.priority}</span>
            </div>
            <p className="description">{ticket.description.substring(0, 150)}...</p>
            <div className="ticket-meta">
              <span className="category">{ticket.category}</span>
              <span className="date">{new Date(ticket.created_at).toLocaleDateString()}</span>
            </div>
            <div className="ticket-actions">
              <select
                value={ticket.status}
                onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TicketList;
