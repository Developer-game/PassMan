import Header from "./../comp/header.jsx";
import Middle from "./../comp/middle.jsx";
import Footer from "./../comp/footer.jsx";
import Logout from "./../comp/logout.jsx";

function Dashboard() {
  return (
    <div className="relative min-h-screen overflow-x-hidden hide-scrollbar">
      <div className="absolute inset-0 -z-10 w-full items-center py-24 
        [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
      </div>

      <Header />
      <Middle />
      <Logout/>
      <Footer />
    </div>
  );
}

export default Dashboard;
