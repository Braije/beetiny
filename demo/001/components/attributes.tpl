<template>
  <div>
    <h2>Events</h2>
    <p>A short reminder about events</p>
<pre>
on("anyEventName", method)
off("anyEventName", method);
fire("anyEventName", { ... });
</pre>  

    <h2>Attributes</h2>
<p>
You can catch these events from anywhere in your code (see upper).
</p>
<fieldset>
<legend>Example 1</legend>

<pre>
&lt;input @change="toto">&lt;/input>
</pre>
<pre>
toto: () => { 
  this.$("#rangeValue").innerHTML = this.elm.value;
}
</pre>
<p>
  <input @change="toto" type="range" class="customClass" />
  <span id="rangeValue"></span>
</p>
</fieldset>    

<fieldset>
<legend>Example 2</legend>

<pre>
&lt;button @click="tutu(1, true, 'text')">&lt;/button>
</pre>
<pre>
tutu: (num, bool, txt) => { 
  if (!this.elm.counter) {
    this.elm.counter = num;
  }
  this.elm.counter++;
  this.$("#myCounter").innerHTML = this.elm.counter;
}
</pre>
<p>
  <button @click="tutu(1, true, 'text')">Increment</button>
  <span id="myCounter"></span>
</p>
</fieldset>  

  </div>
</template>
<script>
BETINY.register({

  // TODO:  yepppa 
  properties: {
    toto: 1
  },

  methods: {

    toto: () => { 
      this.$("#rangeValue").innerHTML = this.elm.value;
    },

    tutu: (num, bool, txt) => { 

      console.log(this.elm.counter);
      if (!this.elm.counter) {
        this.elm.counter = num;
      }

      this.elm.counter++;

      this.$("#myCounter").innerHTML = this.elm.counter;
    }

  },

  init: () => {
    this.on("tutu", () => {
      console.log("Tutu button was click ;-)");
    })
  },

  render: () => {
  }

});
</script>