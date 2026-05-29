function Home({ media, setMedia }) {

  const user =
    localStorage.getItem("user");

  const handleImage = (e) => {

    const file = e.target.files[0];

    if (file) {

      setMedia(
        URL.createObjectURL(file)
      );
    }
  };

  return (
    <div
      className="home"
      style={{
        backgroundImage: media
          ? `url(${media})`
          : "none",
      }}
    >

      <div className="overlay">

        <h1>
          Welcome to {user}
        </h1>

        <input
          type="file"
          onChange={handleImage}
        />

      </div>

    </div>
  );
}

export default Home;