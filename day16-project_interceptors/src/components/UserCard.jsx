
const UserCard = ({ user }) => {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs tracking-widest text-slate-400 uppercase">
          User Profile
        </span>
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
          ● Active
        </span>
      </div>

      {/* Profile */}
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
          {user.name.firstname[0].toUpperCase()}
          {user.name.lastname[0].toUpperCase()}
        </div>

        <h2 className="mt-4 text-xl font-semibold text-white capitalize">
          {user.name.firstname} {user.name.lastname}
        </h2>

        <p className="text-sm text-slate-400">
          @{user.username}
        </p>
      </div>

      <div className="border-t border-slate-700 my-6" />

      {/* Details */}
      <div className="space-y-5">
        <div>
          <p className="text-xs text-slate-500 mb-1">EMAIL</p>
          <p className="text-sm text-slate-200 break-all">{user.email}</p>
        </div>

        <div>
          <p className="text-xs text-slate-500 mb-1">PHONE</p>
          <p className="text-sm text-slate-200">{user.phone}</p>
        </div>

        <div>
          <p className="text-xs text-slate-500 mb-1">ADDRESS</p>
          <p className="text-sm text-slate-200 capitalize">
            {user.address.number}, {user.address.street}
          </p>
          <p className="text-sm text-slate-400 capitalize">
            {user.address.city} - {user.address.zipcode}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500 mb-1">USER ID</p>
          <p className="text-sm text-slate-200">#{user.id}</p>
        </div>
      </div>

      <div className="border-t border-slate-700 mt-6 pt-5">
        <p className="text-xs text-slate-500 text-center">
          Account Information
        </p>
      </div>

    </div>
  );
};

export default UserCard;
