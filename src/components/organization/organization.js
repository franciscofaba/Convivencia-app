
const Organization = ({ isOpen, toggle }) => {
  return (
    <div className="flex">
        <div className="bg-white border-2 border-black rounded-md m-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
        <div className="p-1">
            <div className="font-bold text-xs">Personal</div>
            <div className="text-xs">Plan Pro</div>
        </div>
    </div>
  );
};

export default Organization;