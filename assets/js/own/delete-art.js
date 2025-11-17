function getArtId(id) {
    let deleteArtModal = document.getElementById('deleteArtModal');
  document.getElementById("btnDeleteArt").onclick = () => {
    fetch(`${BASE_URL}/articles/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${myToken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        getAllArt();
      });
  };
}
