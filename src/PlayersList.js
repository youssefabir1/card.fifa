import Player from './Player';
import Players from './players';

function PlayersList() {
  return (
    <div className="PlayersList" style ={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {Players.map((props) => (
            <Player key={props.id} name={props.name} age={props.age} nationality={props.nationality} equipe={props.equipe} numerodemaillot={props.numerodemaillot} image={props.image} />
        ))}
    </div>
  );
}

export default PlayersList;