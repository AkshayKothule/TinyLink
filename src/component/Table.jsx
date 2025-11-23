// src/components/Table.jsx
import React from 'react';
import CopyButton from './CopyButton';
import Button from './Button';

const Table = ({ links, onDelete }) => {
  if (!links.length) {
    return <p className="text-center">No links found.</p>;
  }

  return (
    <table className="table table-striped table-hover">
      <thead className="thead-dark">
        <tr>
          <th>Short Code</th>
          <th>Target URL</th>
          <th>Total Clicks</th>
          <th>Last Clicked</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {links.map(link => (
          <tr key={link.code}>
            <td>{link.code}</td>
            <td className="text-truncate" style={{ maxWidth: '250px' }}>{link.url}</td>
            <td>{link.clicks}</td>
            <td>{link.lastClicked || '-'}</td>
            <td>
              <CopyButton text={link.url} />{' '}
              <Button onClick={() => onDelete(link.code)} styleType="danger">Delete</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
