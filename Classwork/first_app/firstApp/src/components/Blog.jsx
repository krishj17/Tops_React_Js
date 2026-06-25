export default function Blog(UserProps) {
  return (
    <>
        <h3>Article By: {UserProps.username}</h3> {/* using props data. */}
        <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nihil quam tempore incidunt voluptates porro 
            voluptatibus at minus eveniet velit nam alias expedita consequuntur similique doloribus modi, iure quos dicta eligendi?
        </p>
    </>
  )
}
