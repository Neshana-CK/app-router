export default async function blog({ params }) {
  const { id } =await params;
  return(
    <div>
        <h1>Blog ID: {id}</h1>
    </div>
  )
  

}