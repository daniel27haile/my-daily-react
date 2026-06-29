

type UserCardProps = {
    name: string;
    email: string
}

function UserCard({name, email}: UserCardProps){

    return (
      <>
        <h3>{name}</h3>
        <h2>{email}</h2>
      </>
    );
}

export default UserCard;
