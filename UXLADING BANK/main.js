      let balance = 5000000;
      let cashback = 0;
      let pinStr = "";
      const CORRECT_PIN = "1122";

      function nav(id) {
        document
          .querySelectorAll(".view")
          .forEach((v) => v.classList.remove("active"));
        document.getElementById(id).classList.add("active");

        const header = document.getElementById("auth-header");
        if (id === "v-idle" || id === "v-pin") {
          header.style.display = "none";
        } else {
          header.style.display = "block";
        }
      }

      function key(n) {
        if (n === "C") pinStr = "";
        else if (pinStr.length < 4) pinStr += n;
        document.getElementById("pin-display").innerText = "*".repeat(
          pinStr.length,
        );
      }

      function checkPin() {
        if (pinStr === CORRECT_PIN) {
          nav("v-main");
        } else {
          alert("PIN kod noto'g'ri!");
          pinStr = "";
          key("C");
        }
      }

      function updateStats() {
        document.getElementById("bal-txt").innerText =
          `Balans: ${balance.toLocaleString()}`;
        document.getElementById("cb-txt").innerText =
          `CB: ${cashback.toLocaleString()}`;
      }

      function pay(amount, name, isService = true) {
        const comm = amount * 0.0025; 
        const total = amount + comm;

        if (balance >= total) {
          balance -= total;
          let logMsg = `${name} uchun ${amount.toLocaleString()} UZS yechildi.\nKomissiya: ${comm.toLocaleString()} UZS`;

          if (isService) {
            const cb = amount * 0.01; 
            cashback += cb;
            logMsg += `\nCashback berildi: ${cb.toLocaleString()} UZS`;
          }

          alert(logMsg);
          updateStats();
          nav("v-main");
        } else {
          alert("Hisobingizda mablag' yetarli emas!");
        }
      }

      function deposit() {
        balance += 500000;
        alert("Depozit muvaffaqiyatli to'ldirildi: +500,000 UZS");
        updateStats();
      }

      function logout() {
        pinStr = "";
        key("C");
        nav("v-idle");
      }

      updateStats();