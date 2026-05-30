import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trash2, 
  ArrowLeft, 
  Search, 
  Ticket as TicketIcon, 
  MapPin, 
  User, 
  Calendar 
} from 'lucide-react';

const ManageTicket = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await fetch('http://localhost:5008/api/tickets');
        const data = await response.json();
        setTickets(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch tickets');
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  const handleDelete = async (ticketId) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      setDeletingId(ticketId);
      
      try {
        const response = await fetch(`http://localhost:5008/api/tickets/${ticketId}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          setTimeout(() => {
            setTickets(tickets.filter((ticket) => ticket._id !== ticketId));
            setDeletingId(null);
          }, 400);
        } else {
          alert('Failed to delete ticket');
          setDeletingId(null);
        }
      } catch (err) {
        alert('Error deleting ticket');
        setDeletingId(null);
      }
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    const passenger = ticket.passengers?.[0];

    return [
      ticket.source,
      ticket.destination,
      passenger?.name
    ].some(field =>
      field?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  if (loading) return (
    <div className="manage-loading">
      <div className="spinner"></div>
      <p>Syncing Ticket Database...</p>
    </div>
  );

  return (
    <div className="manage-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .manage-page {
          min-height: 100vh;
          background: #f0efe0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          padding: 40px 20px;
          color: #1e293b;
        }

        .manage-container {
          max-width: 1100px;
          margin: 0 auto;
          animation: slideUp 0.6s ease-out;
        }

        .manage-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .title-area h2 {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 1.8rem;
          margin: 0;
          color: #0f172a;
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: white;
          border: 1px solid #e2e8f0;
          padding: 10px 18px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 600;
          color: #64748b;
          transition: all 0.3s;
        }

        .back-btn:hover {
          background: #f1f5f9;
          color: #6366f1;
          transform: translateX(-5px);
        }

        .search-wrapper {
          position: relative;
          margin-bottom: 25px;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .search-input {
          width: 100%;
          padding: 14px 14px 14px 50px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background: white;
          font-size: 0.95rem;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
        }

        .table-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05);
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          padding: 16px 18px;
        }

        .passenger-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .avatar-small {
          width: 32px;
          height: 32px;
          background: #eef2ff;
          color: #6366f1;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .delete-btn {
          background: #fff1f2;
          color: #e11d48;
          border: 1px solid #fecdd3;
          padding: 8px 12px;
          border-radius: 10px;
          cursor: pointer;
        }

        .ticket-row.fade-out {
          animation: fadeOut 0.4s forwards;
        }

        @keyframes fadeOut {
          to { opacity: 0; transform: scale(0.95); }
        }
      `}</style>

      <div className="manage-container">
        <header className="manage-header">
          <h2><TicketIcon size={28} /> Manage Tickets</h2>
          <button className="back-btn" onClick={() => navigate('/admindashboard')}>
            <ArrowLeft size={18} /> Back
          </button>
        </header>

        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input
            className="search-input"
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-card">
          <table>
            <tbody>
              {filteredTickets.map((ticket) => {
                const passenger = ticket.passengers?.[0];

                return (
                  <tr key={ticket._id} className={`ticket-row ${deletingId === ticket._id ? 'fade-out' : ''}`}>
                    <td>
                      <div className="passenger-info">
                        <div className="avatar-small">
                          {passenger?.name?.charAt(0) || "?"}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>
                            {passenger?.name || "N/A"}
                          </div>
                          <div style={{ fontSize: '12px', color: '#64748b' }}>
                            {passenger?.gender || "N/A"}, {passenger?.age || "--"} yrs
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>{ticket.source} → {ticket.destination}</td>
                    <td>{ticket.coachType}</td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(ticket._id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default ManageTicket;