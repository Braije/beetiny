<template>
    <div>
        Another component who's can catch "toto".
        The value selected is: <b id="toto"></b>
    </div>
</template>

<script>
BETINY.register({
    
    methods: {
        toto: () => { 
          document.querySelector('#toto').innerHTML = this.elm.value;
        },
    }
});
</script>