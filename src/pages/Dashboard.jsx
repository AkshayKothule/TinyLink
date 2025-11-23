import React, { useEffect, useState } from "react";
import { getLinks, deleteLink, createLink } from "../service/api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [links, setLinks] = useState([]);
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadLinks();
  }, []);

  const loadLinks = async () => {
    try {
      const res = await getLinks();
      setLinks(res.data.data); // backend sends {data:[...]}
    } catch (error) {
      console.error("Error loading links:", error);
    }
  };

  const handleCreate = async () => {
    if (!url.trim()) {
      alert("URL is required");
      return;
    }

    try {
      const body = { url, code }; // must match backend
      await createLink(body);

      setUrl(""); 
      setCode("");

      loadLinks(); // refresh table
    } catch (error) {
      console.error("Create error:", error);
      alert("Error creating link (maybe code already exists)");
    }
  };

  const handleDelete = async (code) => {
    try {
      await deleteLink(code);
      loadLinks();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Links Dashboard</h2>

      {/* ---------------------- ADD LINK FORM ---------------------- */}
      <div className="card p-3 mt-4">
        <h5>Add New Short Link</h5>

        <input
          className="form-control mt-2"
          placeholder="Enter original URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <input
          className="form-control mt-2"
          placeholder="Enter custom code (optional)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button className="btn btn-primary mt-3" onClick={handleCreate}>
          Create Link
        </button>
      </div>

      {/* ---------------------- LINKS TABLE ---------------------- */}
      <table className="table table-bordered text-center mt-4">
        <thead className="table-dark">
          <tr>
            <th>Code</th>
            <th>Original URL</th>
            <th>Total Clicks</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {links.length === 0 ? (
            <tr>
              <td colSpan="5">No links created</td>
            </tr>
          ) : (
            links.map((link) => (
              <tr key={link.code}>
                <td>{link.code}</td>
                <td>{link.url}</td>
                <td>{link.total_clicks}</td>
                <td>{link.created_at || "-"}</td>

                <td>
                  <button
                    className="btn btn-info btn-sm me-2"
                    onClick={() => navigate(`/code/${link.code}`)}
                  >
                    Stats
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(link.code)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
