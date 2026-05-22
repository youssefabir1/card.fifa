import Card from 'react-bootstrap/Card';
import players from './players';

function Player({ name, age, nationality, equipe, numerodemaillot, image }) {
    return (
        <>

            <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={image} />
                <Card.Body>
                    <Card.Title>{name}</Card.Title>
                    <Card.Text>Age: {age}</Card.Text>
                    <Card.Text>Nationality: {nationality}</Card.Text>
                    <Card.Text>Equipe: {equipe}</Card.Text>
                    <Card.Text>Numero de maillot: {numerodemaillot}</Card.Text>
                </Card.Body>

            </Card>
        </>
    );
}

export default Player;





