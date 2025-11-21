function getArtId(id) {
  document.getElementById("btnDeleteArt").onclick = () => {
    fetch(`${BASE_URL}/articles/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${myToken}` }
    })
      .then(res => res.json())
      .then((data) => {
        if (data.result === true) {
          showToast('Success', 'Article deleted successfully!', 'success');
          document.getElementById(`row-${id}`).remove();
          getAllArt();
          // Close modal
          const modal = bootstrap.Modal.getInstance(document.getElementById('deleteArtModal'));
          if (modal) modal.hide();
        } else {
          showToast('Error', data.message || 'Failed to delete article', 'error');
        }
      })
      .catch((err) => {
        showToast('Error', 'Failed to delete article', 'error');
      });
  };
}
// remove style from bntDelete cuz it's have error when we click btn close in modal
document.getElementById("btnClose").onclick = () => {
  document.getElementById("deleteArtModal").removeAttribute("style");
};
