 Class User {
constructor(name) {
if (this.constructor User) (

throw new Error("Нельзя создать абстрактный класс. User");

constructor(name)

C155,nome sane;

Enzow new Error("Meron getRole() должен быть реализован");

getRole() [

throw new Errur("Метод бойстson() должен быть реализован");

doAction(){

// Студент

class Student extends User

#status - "ничего не сдано

getRole() |

гетог "Студент";

daAction(){

if (this.#status "ничего не сдано") гетит "Задание уже отправлено:

this,#status "задание отправлено"; сетети "Студент сдал задание":

getStatus(){

return this.status;

// Преподаватель

class Teacher extends User [

getRole() [

гетити "Преподаватель":

}

doAction(){

гетити "Преподаватель провероет задания;

// Систина

class EducationSystem (

#user null;

Blog:

createUser(name, role) (

if (role student") this #user new Student(name);

} else {

this.#user new Teacher(папе);

this.#addLog("Создан пользователь: $(паве) ($(this.#user.getRole())));

return this #user;

performAction() { if (this.#user) (

F

retum "Сначала создайте пользователя";

const result this.#user-doAction();

this, Paddlog Sithis.wuser.getRole): $(result));

return result;

#addLog(text)

const time new Date().toLocaleTimeString(); this.#log.push([S[time]] $(text));

getLog() {

retorn this.alog.join("");

1

Работа с интерфейсо const system Educationlysten();

function createUser() {

const name document.gettlementById(sane").value; const role document.getElementById('role").value;

const out document.getElementById("out");

if (name)

out.textContent "Введите имя"; return;

1

Const USEF system.createUser(name, role);

out.textContent Пользователь создан: $user.getRole());

function doAction(){

document.getElementById("out"), textContent

system.perforsAction();

Function showLing()

document.getElementById("out").textContent

system.getLog
