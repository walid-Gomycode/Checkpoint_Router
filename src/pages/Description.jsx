import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
//import { moviesData } from "../moviesData";
import { Button, Col, Container, Row } from "react-bootstrap";

import { useMovies } from "../context/MovieContext";


const Description = () => {
  //useParams : pour récupérer la partie dynamique de l'URL (title)
  const params = useParams();

  //usestate : pour mettre le film trouvé dans un état movie
  const [movie, setMovie] = useState({});

  // 👇 récupérer les films depuis le contexte global
  const { movies } = useMovies();

  //useNavigate : pour naviguer programatiquement
  const navigate = useNavigate();

  //rechercher le film dans le tableau movies en fonction de  récupéré dans l'URL
  //mettre le film trouvé dans l'état movie : composant se re-render à chaque changement de params.id
  useEffect(() => {
    setMovie(movies.find((el) => el.id === +params.id));
  }, [params.id, movies]);

  //console.log(movie);
  return (
    <div style={{ color: "beige" }}>
      <Container>
        <Row>
          <h2>{movie.title}</h2>
        </Row>

        <Row>
          <Col md={6}>
            <p>{movie.description}</p>
            <hr />
            {/*<Button variant="light" href="/">*/}
            {/*<Button variant="light" onClick={() => navigate("/")}>*/}
            <Button             
              variant="light"
              className="m-2"
              onClick={() => navigate(-1)}
            >
              Back to Home
            </Button>
          </Col>
          <Col md={6}>
            <iframe
              width="600"
              height="400"
              src={movie.trailer}
              title="YouTube video player"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>        
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Description;
