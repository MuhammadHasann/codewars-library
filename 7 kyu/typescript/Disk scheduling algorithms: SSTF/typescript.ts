export const sstf = (requestQueue: number[], head: number): number => {
  const pendingRequests = [...requestQueue];
  let totalMovement = 0;

  while (pendingRequests.length > 0) {
    let closestIndex = 0;

    for (let i = 1; i < pendingRequests.length; i++) {
      if (
        Math.abs(pendingRequests[i] - head) <
        Math.abs(pendingRequests[closestIndex] - head)
      ) {
        closestIndex = i;
      }
    }

    const nextHead = pendingRequests.splice(closestIndex, 1)[0];

    totalMovement += Math.abs(nextHead - head);
    head = nextHead;
  }

  return totalMovement;
};
