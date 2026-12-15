
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Student from "./Props.jsx";
import List from "./List.jsx";

function App() {
  return (
    <>
      <Header />
      <Card />
      <Food />

      <Student name="John" age={20} isStudent={true} />
      <Student name="Vansh" age={18} isStudent={true} />
      <Student name="Jane" age={20} isStudent={false} />
      <Student/>


       <List />
      <Footer />
    </>
  );
}

export default App;
