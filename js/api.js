
function xhrGet(url, onSuccess, onError, onProgress) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4) {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          onSuccess && onSuccess(data);
        } catch (err) {
          onError && onError(err);
        }
      } else {
        onError && onError(new Error('Request failed. Status: ' + xhr.status));
      }
    }
  };
  xhr.onprogress = function(e) {
    onProgress && onProgress(e);
  };
  xhr.onerror = function(e) {
    onError && onError(new Error('Network error'));
  };
  xhr.send();
}

function fetchAllProducts(onSuccess, onError, onProgress) {
  xhrGet('https://dummyjson.com/products', onSuccess, onError, onProgress);
}

function fetchProductById(id, onSuccess, onError) {
  xhrGet('https://dummyjson.com/products/' + encodeURIComponent(id), onSuccess, onError);
}

window.fetchAllProducts = fetchAllProducts;
window.fetchProductById = fetchProductById;