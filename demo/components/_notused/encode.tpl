<script>

    const encode = str => {
        return window.btoa(unescape(encodeURIComponent(str)));
    };
    const decode = str => {
        return decodeURIComponent(escape(window.atob(str)));
    };

    BETINY.extend({
        encode: encode,
        decode: decode
    });

</script>