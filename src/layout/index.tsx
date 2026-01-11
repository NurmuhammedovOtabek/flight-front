import { NavLink, Outlet } from 'react-router-dom';

function MainLayout() {
    return (
      <div>
        <div>
          <div className="flex gap-6 items-center justify-center shadow mb-15 h-20">
            <NavLink to="/reys">reys</NavLink>
            <NavLink to="/">users</NavLink>
          </div>
          <Outlet/>
        </div>
      </div>
    );
}

export default MainLayout;