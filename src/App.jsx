import WelcomeMessage from "./components/WelcomeMessage"
import UserCard from "./components/UserCard";
import Counter from "./components/Counter";
import SearchableUserList from "./components/SearchableUserList";
import Counter2 from "./components/Counter2";
import Course from './components/Course';
import Profile from "./components/Profile";
import CssBoxModel from './components/CssBoxModel'
function App() {

  return (
    <>
      <WelcomeMessage />
      <UserCard name="Daniel" email="daniel@gmail.com" />
      <Counter />
      <SearchableUserList />
      <Counter2 />

      <Course
        title="AI Engineer full course"
        desciption="Python, RAG, and hands-on projects"
        level="Beginner"
      />

      <Profile 
      fullname="Daniel Haile"
      role="Software Engineer"
      years_of_experience="8+"
      skills={["JavaScript", "React", "Angular", "AWS"]}
      
      />

      <CssBoxModel />
    </>
  );
}

export default App
