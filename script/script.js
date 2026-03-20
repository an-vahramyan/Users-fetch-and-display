 async function showUsers() {
      const count = document.getElementById('count').value;
      const grid = document.getElementById('grid');
      const status = document.getElementById('status');

      // բեռնման ստատուս
      status.textContent = 'Loading...';
      grid.innerHTML = '';

      // տվյալների հարցում
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const users = await response.json();

      status.textContent = '';

      // վերցնում ենք անհրաժեշտ քանակըքարտերի
      const limited = users.slice(0, count);

      // ամեն յուզերի համար քարտի ստեղծում
      limited.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
          <h2>${user.name}</h2>
          <p>✉ <a href="mailto:${user.email}">${user.email}</a></p>
          <p>☎ ${user.phone}</p>
          <p>🌐 <a href="https://${user.website}">${user.website}</a></p>
          <p>🏢 ${user.company.name}</p>
        `;

        grid.appendChild(card);
      });
    }