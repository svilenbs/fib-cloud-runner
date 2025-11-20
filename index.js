const functions = require('@google-cloud/functions-framework');

function iter(x = 0) {
    var arr = [0, 1, 1];
    for (var i = 3; i < x; i++)
        arr[i] = arr[i - 1] + arr[i - 2];
    return arr.join(',');
}

functions.http('fib', (req, res) => {
    res.set('Content-Type', 'text/plain');
    var z = Number(req.query.n);
    console.log(iter(z));
    res.send(iter(z));
});

