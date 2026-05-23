const fs = require("fs");

const logMessage = (message) => {
  const log = `${new Date().toISOString()} - ${message}\n`;

  fs.appendFile("log.txt", log, (err) => {
    if (err) {
      console.error("Ошибка записи лог:", err);
      return;
    }

    console.log("Сообщение записано в лог");
  });
};

module.exports = { logMessage };
