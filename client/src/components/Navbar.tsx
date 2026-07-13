
interface NavbarProps {
  toggleSidebar: () => void;
}

export default function Navbar({ toggleSidebar }: NavbarProps) {

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-slate-200/50 flex justify-between items-center px-6 h-16 sticky top-0 z-10">
      <div className="flex items-center">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-xl hover:bg-slate-100 mr-3 lg:hidden transition-colors duration-200"
          aria-label="Toggle sidebar"
        >
          <span className="material-icons text-slate-600">menu</span>
        </button>
        <h1 className="text-xl font-semibold text-slate-700 flex items-center">
          <span className="material-icons text-blue-600 mr-3 text-2xl">location_on</span>
          <span className="hidden sm:inline">Sistema de Monitoreo ATSC</span>
          <span className="sm:hidden">Monitor ATSC</span>
        </h1>
      </div>
    </header>
  );
}
