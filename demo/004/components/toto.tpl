<template>
  <div>
    <h1>
      {p:value} {slot}
    </h1>
    <button  type="button">
      button
    </button>
  </div>
</template>

<style>
  h1 {
    margin: 0;
    padding: 10px;
    color: #fff;
    background-color: #369;
  }
</style>

<script>
// later ... ;)
class toto {

  constructor (params) {
    console.log("sdfdslfkjhqdlfkjh", params);
  }

}

// Current :(
BETINY.register({

  methods: {

    toto: () => {
        // Source elm where @change="toto" is set.
        this.elm;
        // All attributes from elm source
        this.attr;
    },

  },

  init: (elm) => {

    console.log("init", this.elm, this.attr);

    // From others template, you can catch this event.
    this.on("tutu", () => {
        console.log("Tutu button was click ;-)");
    });

  },

  render: (elm) => {
    console.log("render", this.elm, this.attr);
  }

});
</script>