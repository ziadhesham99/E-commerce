import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { makeApiCall } from '../../makeApiCall.tsx';

export default function EditUser() {
  const [searchParams] = useSearchParams();
  const userId = searchParams.get('id');
  const navigate = useNavigate();
  const [roles, setRoles] = useState<string[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!userId) {
      setError('User ID is missing.');
      setLoading(false);
      return;
    }

    const fetchRoles = async () => {
      try {
        const rolesRes = await makeApiCall({
          method: 'GET',
          url: '/roles',
          auth: true,
        });
        setRoles(Object.keys(rolesRes) || []);
      } catch (err) {
        setError('Error fetching roles.' + err);
      } finally {
        setLoading(false);
      }
    };

    fetchRoles();
  }, [userId]);

  const handleUpdateRole = async () => {
    if (!userId || !selectedRole) return;
    try {
      await makeApiCall({
        method: 'PATCH',
        url: `/roles`,
        auth: true,
        data: {
          userId: userId,
          role: selectedRole,
          adminPassword: import.meta.env.VITE_ADMIN_PASSWORD,
        },
      });
      alert('Role updated successfully!');
      navigate(-1);
    } catch (err) {
      alert('Error updating role.' + err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="max-w-md mx-auto p-6  rounded-lg shadow">
      <h2 className="text-2xl font-semibold text-center mb-4">Edit Role</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium">User Role</label>
        <select
          value={selectedRole}
          onChange={e => setSelectedRole(e.target.value)}
          className="w-full p-2 border rounded bg-l-sbg dark:bg-d-sbg"
        >
          <option value="" disabled>
            Select a role
          </option>
          {roles.map(role => (
            <option
              className={`bg-l-sbg dark:bg-d-sbg`}
              key={role}
              value={role}
            >
              {role}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleUpdateRole}
        className="w-full p-2 bg-l-btn dark:bg-d-btn hover:bg-l-btnHover dark:hover:bg-d-btnHover rounded"
        disabled={!selectedRole}
      >
        Update Role
      </button>
    </div>
  );
}
