const url = '/api/menu';

async function getData(path = '') {
  const response = await fetch(url + path);
  if (!response.ok) throw new Error(response.status);
  return response.json();
}

export const getMenu = () => getData();
export const getProduct = (id) => getData('/' + encodeURIComponent(id));
