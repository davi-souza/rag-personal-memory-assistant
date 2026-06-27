const baseUrl = 'http://0.0.0.0:3000/memories';

export const fetchMemories = async () => {
  const response = await fetch(`${baseUrl}`);
  return await response.json();
}

export const talk = async (message: string) => {
  const response = await fetch(`${baseUrl}/talk`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ rawText: message }),
  });
  return await response.json();
}

export const deleteMemory = async (memoryId: string) => {
  const response = await fetch(`${baseUrl}/${memoryId}`, {
    method: 'DELETE',
  });
  return response.ok;
}