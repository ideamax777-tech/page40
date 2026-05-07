const { src, dest } = require('gulp');

// Копіювання HTML
function htmlTask() {
    return src('app/*.html')
        .pipe(dest('public'));
}

// Копіювання CSS
function cssTask() {
    return src('app/*.css')
        .pipe(dest('public'));
}

// Копіювання JS
function jsTask() {
    return src('app/*.js')
        .pipe(dest('public'));
}

exports.default = function () {
    htmlTask();
    cssTask();
    jsTask();
}