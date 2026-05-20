import { Route, Routes } from "react-router";
import NewProject from "../pages/new-project";
import Company from "../pages/company";
import Home from "../pages/home";
import Container from "../components/container";
import Projects from "../pages/projects"
import Project from "../pages/project";
import PageNotFound from "../pages/not-found";

const Routing = () => {
  return (
    <Container>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/company" element={<Company />} />
        <Route path="/new-project" element={<NewProject />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<Project />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Container>
  );
};

export default Routing;
