import Container from "../Container/Container";
import Information from '../Information/Information'
import Allbook from "./Allbook";

function Admin() {
  return (
    <section>
        <Container>
          <Information />
          <Allbook />
        </Container>
    </section>
  );
}

export default Admin;