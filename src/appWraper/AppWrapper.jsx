import Home from "../v2/Home";

// The preloader lives in index.html and is dismissed from main.jsx (for every route),
// so the home page renders immediately with no artificial delay.
// Redesigned dark home page. To switch back to the previous design, render <MainLayout /> from "../layout/MainLayout" here.
const AppWrapper = () => <Home />;

export default AppWrapper;
