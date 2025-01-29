import { useEffect, useState } from 'react';
import { makeApiCall } from '../../makeApiCall.tsx';
import { Link } from 'react-router-dom';
import { FaPen } from 'react-icons/fa';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [usersCount, setUsersCount] = useState(0);
  const [page, setPage] = useState(0);
  const itemsPerPage = 15;
  const totalPages = Math.ceil(usersCount / itemsPerPage) || 1;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await makeApiCall({
          method: 'GET',
          url: '/users',
          auth: true,
          data: { limit: itemsPerPage, page: page },
        });
        setUsers(res.users || []);
        setUsersCount(res.count || 0);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    fetchUsers().then(() => {});
  }, [page]);

  const handlePrevious = () => {
    if (page > 0) setPage(prev => prev - 1);
  };
  const handleNext = () => {
    if (page < totalPages - 1) setPage(prev => prev + 1);
  };

  return (
    <div>
      <div>
        <div className="mb-4">Total Users: {usersCount}</div>
        <ul>
          <li className="flex gap-2 items-center px-2 py-1 bg-l-sbg dark:bg-d-sbg">
            <p className="font-bold border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
              Name
            </p>
            <p className="font-bold border-r-2 w-2/5 border-r-white px-1 overflow-hidden">
              Email
            </p>
            <p className="font-bold w-1/4 overflow-hidden">Role</p>
            <div className="w-[12%] md:w-[8%]"></div>
          </li>
          {users.map((user, index) => (
            <li key={index} className="flex gap-2 items-center px-2 py-1">
              <p className="border-r-2 w-1/4 border-r-white px-1 overflow-hidden">
                {user.firstname} {user.lastname}
              </p>
              <p className="border-r-2 w-2/5 border-r-white px-1 overflow-hidden">
                {user.email}
              </p>
              <p className="w-1/4 overflow-hidden">{user.role}</p>
              <button
                className={`w-[12%] md:w-[8%] flex justify-center rounded-md p-1 ml-auto bg-green-800 hover:bg-green-500`}
              >
                <Link to={`/adminPanel/editUser?id=${user.id}`}>
                  <FaPen size={20} />
                </Link>
              </button>
              <button className="w-[12%] md:w-[8%] bg-error rounded-md p-1 ml-auto">
                Delete
              </button>
            </li>
          ))}
        </ul>
        <div className="absolute bottom-0 left-[50%] transform -translate-x-1/2 text-md font-bold flex items-center gap-4">
          <button
            onClick={handlePrevious}
            disabled={page === 0}
            className={`p-1 px-2 rounded-md ${
              page === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-70'
            }`}
          >
            &lt;
          </button>
          Page {page + 1}/{totalPages}
          <button
            onClick={handleNext}
            disabled={page >= totalPages - 1}
            className={`p-1 px-2 rounded-md ${
              page >= totalPages - 1
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:opacity-70'
            }`}
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
