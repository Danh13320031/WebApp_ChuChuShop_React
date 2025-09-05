import { Outlet } from "react-router-dom";

ErrorLayout.propTypes = {};

function ErrorLayout(props) {
  return (
    <>
      <main className="main" id="main">
        <Outlet />
      </main>
    </>
  );
}

export default ErrorLayout;
