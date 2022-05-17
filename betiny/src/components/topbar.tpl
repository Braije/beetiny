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

    _background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' xmlns:svgjs='http://svgjs.com/svgjs' width='1440' height='200' preserveAspectRatio='none' viewBox='0 0 1440 200'%3e%3cg mask='url(%26quot%3b%23SvgjsMask1476%26quot%3b)' fill='none'%3e%3crect width='1440' height='200' x='0' y='0' fill='url(%23SvgjsLinearGradient1477)'%3e%3c/rect%3e%3cpath d='M0 0L253.58 0L0 46.94z' fill='rgba(255%2c 255%2c 255%2c .1)'%3e%3c/path%3e%3cpath d='M0 46.94L253.58 0L538.8100000000001 0L0 65.03999999999999z' fill='rgba(255%2c 255%2c 255%2c .075)'%3e%3c/path%3e%3cpath d='M0 65.03999999999999L538.8100000000001 0L1026.8500000000001 0L0 103.67999999999999z' fill='rgba(255%2c 255%2c 255%2c .05)'%3e%3c/path%3e%3cpath d='M0 103.67999999999999L1026.8500000000001 0L1155.4 0L0 122.25999999999999z' fill='rgba(255%2c 255%2c 255%2c .025)'%3e%3c/path%3e%3cpath d='M1440 200L1166.02 200L1440 194.11z' fill='rgba(0%2c 0%2c 0%2c .1)'%3e%3c/path%3e%3cpath d='M1440 194.11L1166.02 200L537.17 200L1440 124.24000000000001z' fill='rgba(0%2c 0%2c 0%2c .075)'%3e%3c/path%3e%3cpath d='M1440 124.24L537.17 200L453.23999999999995 200L1440 57.83999999999999z' fill='rgba(0%2c 0%2c 0%2c .05)'%3e%3c/path%3e%3cpath d='M1440 57.839999999999975L453.24 200L436.47 200L1440 51.21999999999998z' fill='rgba(0%2c 0%2c 0%2c .025)'%3e%3c/path%3e%3c/g%3e%3cdefs%3e%3cmask id='SvgjsMask1476'%3e%3crect width='1440' height='200' fill='white'%3e%3c/rect%3e%3c/mask%3e%3clinearGradient x1='21.53%25' y1='255%25' x2='78.47%25' y2='-155%25' gradientUnits='userSpaceOnUse' id='SvgjsLinearGradient1477'%3e%3cstop stop-color='rgba(0%2c 69%2c 158%2c 1)' offset='0.37'%3e%3c/stop%3e%3cstop stop-color='rgba(0%2c 69%2c 158%2c 1)' offset='0.48'%3e%3c/stop%3e%3cstop stop-color='rgba(0%2c 69%2c 158%2c 1)' offset='1'%3e%3c/stop%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e");

    background-position: center center;
    background-repeat: repeat;
    background-size: cover;
    background-image: url("/betiny/src/images/background-bottom.jpg");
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
