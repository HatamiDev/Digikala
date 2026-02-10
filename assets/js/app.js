$(document).ready(function(){
    $('.category-list > ul > li:first-child').addClass('active');
    $('.category-list > ul > li').on('mouseenter',function(){
        $(this).addClass('active').siblings().removeClass('active');
    });
});
