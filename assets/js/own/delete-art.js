function getArtId(id) {
  let deleteArtModal = document.getElementById("deleteArtModal");
  document.getElementById("btnDeleteArt").onclick = () => {
    fetch(`${BASE_URL}/articles/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${myToken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        document.getElementById(`row-${id}`).remove();
        getAllArt();
      });
  };
}
// remove style from bntDelete cuz it's have error when we click btn close in modal
document.getElementById("btnClose").onclick = () => {
  document.getElementById("deleteArtModal").removeAttribute("style");
};
