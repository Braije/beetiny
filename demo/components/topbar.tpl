<template>
  <div class="topbar flex items-center select-none text-white relative bg-blue-900">

    <h1><b>Be</b>tiny <span>Beta</span></h1>

    <h2>{title}</h2>

    <div class="topbar-actions">

      <button data-if="!login" name="login" type="button" class="login">
        <icon name="login"></icon>
        <span>Login</span>
      </button>

      <button data-if="login" name="logout" type="button" class="login">
        <icon name="logout"></icon>
        <span>Logout</span>
      </button>

    </div>

  </div>
</template>

<style>
  .topbar {
    background-color: #004494;
    box-shadow: 0 0 5px #444;
    z-index: 15;
    display: flex;
    align-items: center;
    color: #fff;
  }
  .topbar h1,
  .topbar h2 {
    padding: 0;
    margin: 0;
    height: 100px;
    display: flex;
    align-items: center;
    justify-items: center;
  }
  .topbar h1 {
    font-size: 42px;
    position: relative;
    padding: 2px 40px 0 20px;
    background-color: rgba(0,0,0,0.1);
  }
  .topbar h1 b {
    font-weight: normal;
  }
  .topbar h1 span {
    position: absolute;
    font-size: 10px;
    text-transform: uppercase;
    background-color: #080;
    border-radius: 3px;
    padding: 5px 6px 4px;
    line-height: 1;
    top: 22px;
    right: 40px;
    letter-spacing: 1px;
  }
  .topbar h2 {
    line-height: 1;
    padding: 0 20px;
    opacity: .5;
    font-size: 32px;
    letter-spacing: 1px;
    flex-grow: 4;
    justify-content: center;
  }
  .topbar-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    justify-items: center;
    height: 80px;
    padding-right: 20px;
  }
  .topbar-actions button {
    color: #fff;
    text-decoration: none;
    line-height: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-items: center;
    justify-content: center;
    border: 0;
    background-color: rgba(255,255,255,0.1);
      border-radius: 50%;
      margin: 5px;
      padding: 0;
      min-width: 70px;
      min-height: 70px;
  }
  .topbar-actions svg {
    width: 32px;
    height: 32px;
  }
  .topbar-actions button span {
    display: block;
    padding: 8px 0 0;
      display: none;
  }
  .topbar-actions button.login {
    background-color: rgba(0,0,0,0.25);
  }
</style>

<script>
BETINY.register({

  init: () => {

    let h2 =  this.elm.querySelector('h2');

    this.on('routeChange', (evt) => {
      h2.innerHTML = evt.detail;
      document.title = "Betiny - " + evt.detail;
    });

    h2.innerHTML = "Loading ....";

    document.title = "Betiny - Loading ...";

  }

});
</script>
