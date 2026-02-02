 class User {
  constructor(name) {
    if (this.constructor === User) {
      throw new Error("Нельзя создать абстрактный класс User");
    }
    this.name = name;
  }

  getRole() {
    throw new Error("Метод getRole() должен быть реализован");
  }

  doAction() {
    throw new Error("Метод doAction() должен быть реализован");
  }
}

// === Студент ===
class Student extends User {
  #status = "Ничего не сдано";

  getRole() {
    return "Студент";
  }

  doAction() {
    if (this.#status !== "Ничего не сдано") {
      return "Задание уже отправлено";
    }
    this.#status = "Задание отправлено";
    return "Студент сдал задание";
  }

  getStatus() {
    return this.#status;
  }
}

// === Преподаватель ===
class Teacher extends User {
  getRole() {
    return "Преподаватель";
  }

  doAction() {
    return "Преподаватель проверяет задания";
  }
}

// === Система ===
class EducationSystem {
  #user = null;
  #log = [];

  createUser(name, role) {
    if (role === "student") {
      this.#user = new Student(name);
    } else {
      this.#user = new Teacher(name);
    }
    this.#addLog("Создан пользователь: ${name} (${this.#user.getRole()})");
    return this.#user;
  }

  performAction() {
    if (!this.#user) {
      return "Сначала создайте пользователя";
    }
    const result = this.#user.doAction();
    this.#addLog("${this.#user.getRole()}: ${result}");
    return result;
  }

  #addLog(text) {
    const time = new Date().toLocaleTimeString();
    this.#log.push("[${time}] ${text}");
  }

  getLog() {
    return this.#log.join(" | ");
  }
}

// === Работа с интерфейсом ===
const system = new EducationSystem();

function createUser() {
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const out = document.getElementById("out");

  if (!name) {
    out.textContent = "Введите имя";
    return;
  }

  const user = system.createUser(name, role);
  out.textContent = "Пользователь создан: ${user.getRole()}";
}

function doAction() {
  document.getElementById("out").textContent =
    system.performAction();
}

function showLog() {
  document.getElementById("out").textContent =
    system.getLog();
}
